#!/bin/bash

# Backend API Test Script
# This script tests the Connectors API endpoints

API_URL="${API_URL:-http://localhost:4000}"

echo "🧪 Testing Backend API at $API_URL"
echo "=================================="

# Test 1: Health Check
echo ""
echo "1️⃣  Testing Health Check..."
curl -s "$API_URL/health" | jq '.' || echo "❌ Health check failed"

# Test 2: GET /connectors (List all connectors)
echo ""
echo "2️⃣  Testing GET /connectors..."
curl -s -X GET "$API_URL/connectors" \
  -H "Content-Type: application/json" | jq '.' || echo "❌ GET /connectors failed"

# Test 3: POST /connectors (Create a new connector)
echo ""
echo "3️⃣  Testing POST /connectors..."
CONNECTOR_ID=$(curl -s -X POST "$API_URL/connectors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Slack Connector",
    "description": "A test connector for Slack",
    "type": "ACTION",
    "icon": "Slack",
    "params": [
      {
        "name": "webhook_url",
        "label": "Webhook URL",
        "type": "string",
        "required": true
      },
      {
        "name": "channel",
        "label": "Channel",
        "type": "string",
        "required": true
      }
    ],
    "outputSchema": {
      "type": "object",
      "properties": {
        "status": { "type": "string" },
        "messageId": { "type": "string" }
      }
    },
    "apiConfig": {
      "endpoint": "https://hooks.slack.com/services/...",
      "method": "POST"
    },
    "isPublic": false
  }' | jq -r '.id')

if [ -n "$CONNECTOR_ID" ] && [ "$CONNECTOR_ID" != "null" ]; then
  echo "✅ Created connector with ID: $CONNECTOR_ID"
  
  # Test 4: GET /connectors/:id (Get specific connector)
  echo ""
  echo "4️⃣  Testing GET /connectors/$CONNECTOR_ID..."
  curl -s -X GET "$API_URL/connectors/$CONNECTOR_ID" \
    -H "Content-Type: application/json" | jq '.'
  
  # Test 5: PATCH /connectors/:id (Update connector)
  echo ""
  echo "5️⃣  Testing PATCH /connectors/$CONNECTOR_ID..."
  curl -s -X PATCH "$API_URL/connectors/$CONNECTOR_ID" \
    -H "Content-Type: application/json" \
    -d '{
      "description": "Updated test connector for Slack"
    }' | jq '.'
  
  # Test 6: DELETE /connectors/:id (Delete connector)
  echo ""
  echo "6️⃣  Testing DELETE /connectors/$CONNECTOR_ID..."
  curl -s -X DELETE "$API_URL/connectors/$CONNECTOR_ID" \
    -H "Content-Type: application/json"
  echo "✅ Deleted connector"
else
  echo "❌ Failed to create connector"
fi

echo ""
echo "=================================="
echo "✅ API tests completed!"
