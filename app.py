
from flask import Flask, render_template, request, redirect # type: ignore
import pymysql # type: ignore

app = Flask(__name__)


connection = pymysql.connect(
    host='localhost',
    user='root',
    password='1234',
    database='railway'
)


@app.route('/')
def login():
    return render_template('login.html')



@app.route('/register_data', methods=['POST'])
def register_data():

    username = request.form['username']
    email = request.form['email']
    password = request.form['password']

    cursor = connection.cursor()

    sql = """
    INSERT INTO users(username, email, password)
    VALUES(%s, %s, %s)
    """

    cursor.execute(sql, (username, email, password))

    connection.commit()

    return "Register Successful"



@app.route('/login_check', methods=['POST'])
def login_check():

    email = request.form['email']
    password = request.form['password']

    cursor = connection.cursor()

    sql = """
    SELECT * FROM users
    WHERE email=%s AND password=%s
    """

    cursor.execute(sql, (email, password))

    data = cursor.fetchone()

    if data:
        return render_template('home.html', name=data[1])

    else:
        return "Invalid Email or Password"
      


@app.route('/home')
def home():
    return render_template('home.html')


if __name__ == '__main__':
    app.run(debug=True)
