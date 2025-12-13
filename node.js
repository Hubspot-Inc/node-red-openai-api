"use strict";
const OpenaiApi = require("./lib.js");

function formatClientError(error) {
  if (!error) return "Unknown error";
  if (typeof error === "string") return error;
  if (typeof error !== "object") return String(error);

  const message =
    error.message ||
    (error.error && error.error.message) ||
    "Unexpected error from API";

  const status = error.status;
  const code = error.code || (error.error && error.error.code);
  const type = error.type || (error.error && error.error.type);
  const param = error.param || (error.error && error.error.param);
  const requestId =
    (error.headers && (error.headers["x-request-id"] || error.headers["X-Request-Id"])) ||
    error.request_id ||
    (error.error && error.error.request_id);

  const meta = [];
  if (status) meta.push(`status=${status}`);
  if (code) meta.push(`code=${code}`);
  if (type) meta.push(`type=${type}`);
  if (param) meta.push(`param=${param}`);
  if (requestId) meta.push(`request_id=${requestId}`);

  return meta.length ? `${message} (${meta.join(", ")})` : message;
}

module.exports = function (RED) {
  class OpenaiApiNode {
    constructor(config) {
      RED.nodes.createNode(this, config);

      let node = this;
      node.service = RED.nodes.getNode(config.service);
      node.config = config;

      node.on("input", function (msg) {
        if (!node.service) {
          node.status({
            fill: "red",
            shape: "ring",
            text: "OpenaiApi.status.misconfigured",
          });
          node.error("Missing Service Host configuration.", msg);
          return;
        }

        let clientApiKey = node.service.credentials.secureApiKeyValue || "";
        let clientApiBase = node.service.apiBase;
        let clientOrganization = node.service.organizationId;
        let clientAuthHeaderOrQueryName =
          node.service.secureApiKeyHeaderOrQueryName || "Authorization";
        let clientAuthIsQuery = Boolean(node.service.secureApiKeyIsQuery);

        let client = new OpenaiApi(
          clientApiKey,
          clientApiBase,
          clientOrganization,
          {
            headerOrQueryName: clientAuthHeaderOrQueryName,
            isQuery: clientAuthIsQuery,
          }
        );

        let payload;

        const propertyType = node.config.propertyType || "msg";
        const propertyPath = node.config.property || "payload";

        if (propertyType === "msg") {
          payload = RED.util.getMessageProperty(msg, propertyPath);
        } else {
          // For flow and global contexts
          payload = node.context()[propertyType].get(propertyPath);
        }

        const serviceName = node.config.method; // Set the service name to call.

        let serviceParametersObject = {
          _node: node,
          payload: payload,
          msg: msg,
        };

        // Dynamically call the function based on the service name
        if (typeof client[serviceName] === "function") {
          node.status({
            fill: "blue",
            shape: "dot",
            text: "OpenaiApi.status.requesting",
          });

          client[serviceName](serviceParametersObject)
            .then((payload) => {
              if (payload !== undefined) {
                // Update `msg.payload` with the payload from the API response, then send resonse to client.
                msg.payload = payload;
                node.send(msg);
                node.status({});
              }
            })
            .catch(function (error) {
              node.status({
                fill: "red",
                shape: "ring",
                text: "node-red:common.status.error",
              });

              const errorMessage = formatClientError(error);
              msg.openaiApiError = {
                message: errorMessage,
                status: error && typeof error === "object" ? error.status : undefined,
                code: error && typeof error === "object" ? error.code : undefined,
                type: error && typeof error === "object" ? error.type : undefined,
              };
              node.error(errorMessage, msg);
            });
        } else {
          node.status({
            fill: "red",
            shape: "ring",
            text: "OpenaiApi.status.misconfigured",
          });
          node.error(`Method "${serviceName}" does not exist on client.`, msg);
        }
      });
    }
  }

  RED.nodes.registerType("OpenAI API", OpenaiApiNode);
  class ServiceHostNode {
    constructor(n) {
      RED.nodes.createNode(this, n);

      this.secureApiKeyValue = n.secureApiKeyValue;
      this.apiBase = n.apiBase;
      this.secureApiKeyHeaderOrQueryName = n.secureApiKeyHeaderOrQueryName;
      this.secureApiKeyIsQuery = n.secureApiKeyIsQuery;
      this.organizationId = n.organizationId;
    }
  }

  RED.nodes.registerType("Service Host", ServiceHostNode, {
    credentials: {
      secureApiKeyValue: { type: "password" },
      temp: { type: "text" },
    },
  });
};
