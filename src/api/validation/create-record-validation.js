export default {
  "type": "object",
  "properties": {
    "title": {
      "type": "string",
      "minLength": 1,
      "maxLength": 120,
      "pattern": "\\S"
    },
    "description": {
      "type": "string",
      "minLength": 0,
      "maxLength": 1000
    },
    "location": {
      "type": "string",
      "minLength": 1,
      "maxLength": 120,
      "pattern": "\\S"
    }
  },
  "required": [
    "title",
    "description",
    "location"
  ],
  "additionalProperties": false
};
