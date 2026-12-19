import op1 from './operations/health-documentation.js';
import op2 from './operations/login-documentation.js';
import op3 from './operations/me-documentation.js';
import op4 from './operations/logout-documentation.js';
import op5 from './operations/list-records-documentation.js';
import op6 from './operations/create-record-documentation.js';
import op7 from './operations/get-record-documentation.js';
import op8 from './operations/change-status-documentation.js';
import op9 from './operations/add-note-documentation.js';
const metadata = {
  "openapi": "3.0.3",
  "info": {
    "title": "Issue tracking API",
    "version": "1.0.0",
    "description": "Local teaching backend. Protected operations require the bearer token from login."
  },
  "servers": [
    {
      "url": "/"
    }
  ],
  "components": {
    "securitySchemes": {
      "bearerAuth": {
        "type": "http",
        "scheme": "bearer"
      }
    },
    "schemas": {
      "Error": {
        "type": "object",
        "required": [
          "errorCode"
        ],
        "properties": {
          "errorCode": {
            "type": "string"
          }
        }
      },
      "User": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string"
          },
          "displayName": {
            "type": "string"
          },
          "role": {
            "type": "string"
          }
        }
      },
      "Record": {
        "type": "object",
        "properties": {
          "id": {
            "type": "string"
          },
          "ownerId": {
            "type": "string"
          },
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 120
          },
          "description": {
            "type": "string",
            "minLength": 0,
            "maxLength": 1000
          },
          "location": {
            "type": "string",
            "minLength": 1,
            "maxLength": 120
          },
          "status": {
            "type": "string",
            "enum": [
              "open",
              "in_progress",
              "resolved"
            ]
          },
          "createdAt": {
            "type": "string",
            "format": "date-time"
          },
          "notes": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "id": {
                  "type": "string"
                },
                "issueId": {
                  "type": "string"
                },
                "actorId": {
                  "type": "string"
                },
                "text": {
                  "type": "string",
                  "minLength": 1,
                  "maxLength": 500
                },
                "at": {
                  "type": "string",
                  "format": "date-time"
                }
              }
            }
          }
        }
      }
    }
  }
};
export function specification(){
  const paths={};
  paths["/health"] ??= {}; paths["/health"]["get"] = op1;
  paths["/auth/login"] ??= {}; paths["/auth/login"]["post"] = op2;
  paths["/auth/me"] ??= {}; paths["/auth/me"]["get"] = op3;
  paths["/auth/logout"] ??= {}; paths["/auth/logout"]["post"] = op4;
  paths["/issues"] ??= {}; paths["/issues"]["get"] = op5;
  paths["/issues"] ??= {}; paths["/issues"]["post"] = op6;
  paths["/issues/{id}"] ??= {}; paths["/issues/{id}"]["get"] = op7;
  paths["/issues/{id}/status"] ??= {}; paths["/issues/{id}/status"]["post"] = op8;
  paths["/issues/{id}/notes"] ??= {}; paths["/issues/{id}/notes"]["post"] = op9;
  // Keep error responses aligned with the router and each operation's business rules.
  for (const [path, methods] of Object.entries(paths)) for (const [method, op] of Object.entries(methods)) {
    const post = method === 'post', login = path === '/auth/login';
    const statuses = {400: 'INVALID_INPUT', 500: 'INTERNAL_ERROR'};
    if (path !== '/health') statuses[401] = login ? 'INVALID_CREDENTIALS' : 'UNAUTHENTICATED';
    if (post && path !== '/auth/logout') { statuses[413] = 'BODY_TOO_LARGE'; statuses[415] = 'UNSUPPORTED_MEDIA_TYPE'; }
    if (post && !login && path !== '/auth/logout') statuses[403] = 'FORBIDDEN';
    if (path.includes('{id}') || (post && (path === '/loans' || path === '/orders'))) statuses[404] = 'NOT_FOUND';
    if (post && path === '/loans') statuses[409] = 'UNAVAILABLE';
    if (post && path === '/orders') statuses[409] = 'INSUFFICIENT_STOCK';
    if (path.endsWith('/return')) statuses[409] = 'ALREADY_RETURNED';
    if (path.endsWith('/decision')) statuses[409] = 'ALREADY_DECIDED';
    if (path.endsWith('/status')) statuses[409] = 'INVALID_TRANSITION';
    const responses = Object.fromEntries(Object.entries(op.responses).filter(([code]) => Number(code) < 400));
    for (const [status, code] of Object.entries(statuses)) responses[status] = {
      description: code,
      content: { 'application/json': { schema: { type: 'object', required: ['errorCode'], properties: { errorCode: { type: 'string', enum: [code] } } } } }
    };
    methods[method] = { ...op, responses };
  }
  return {...metadata,paths};
}
