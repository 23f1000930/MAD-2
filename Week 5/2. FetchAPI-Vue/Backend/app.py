from flask import Flask, jsonify, request
from flask_cors import CORS

fruits = [{'id': 1, 'emoji': '🍍', 'price': 200}] # {id: , emoji, price}

def createApp():
    app = Flask(__name__)
    #CORS(app, origin="*")  # it allows from any api/origin/endpoint request to access this backend app
    CORS(app, origin="http://localhost:5500/")  # for allowing a particular url/api/origin/endpoint to access this backend app
    return app

app = createApp()

@app.route('/fruits', methods=['GET' ])
def get_fruits():
    return jsonify(fruits)

@app.route('/fruits', methods=['POST' ])
def add_fruits():
    data = request.get_json()
    fruits.append(data)
    return jsonify(fruits), 201

#Given an id then change the particular fields of that id
@app.route('/fruits/<int:id>', methods=['PATCH'])
def patch_fruits(id):
    data = request.get_json()
    fruits.pop()
    fruits.append(data)
    return jsonify(fruits), 200

@app.route('/fruits/<int:id>', methods=['DELETE'])
def delete_fruits(id):
    data = request.get_json()
    deleted_item = fruits.pop()
    return jsonify(delete_fruits), 200


if (__name__ == "__main__") :
    app.run(debug=True)

