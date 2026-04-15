from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    try:
        data = request.json
        expression = data.get("expression", "")
        # Python ka eval() BODMAS rules handle karta hai
        result = eval(expression)
        return jsonify({"result": result})
    except Exception:
        return jsonify({"result": "Error"}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8099)