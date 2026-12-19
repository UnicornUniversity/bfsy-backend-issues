export default {
  "type": "object",
  "properties": {
    "status": {
      "type": "string",
      "enum": [
        "in_progress",
        "resolved"
      ]
    }
  },
  "required": [
    "status"
  ],
  "additionalProperties": false
};
