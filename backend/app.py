from flask import Flask,request,jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="birds"
)

@app.route("/species")
def species():

    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM species")

    return jsonify(cursor.fetchall())

@app.route("/species/<id>")
def one_species(id):

    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM species WHERE id=%s",(id,))

    return jsonify(cursor.fetchone())

@app.route("/species",methods=["POST"])
def add_species():

    data = request.json

    cursor = db.cursor()

    cursor.execute(
        "INSERT INTO species(name,lifespan,size,weight) VALUES(%s,%s,%s,%s)",
        (data["name"],data["lifespan"],data["size"],data["weight"])
    )

    db.commit()

    return {"message":"added"}

app.run(debug=True)