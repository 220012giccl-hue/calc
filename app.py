import math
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

        # Scientific context for evaluation
        allowed_names = {
            'sin': math.sin,
            'cos': math.cos,
            'tan': math.tan,
            'sqrt': math.sqrt,
            'log': math.log10,
            'ln': math.log,
            'pi': math.pi,
            'e': math.e,
            'pow': pow,
            'abs': abs,
            'round': round
        }

        # BODMAS evaluation with restricted globals
        # Note: We replace some symbols to match Python syntax if needed
        # (e.g., ^ to **) if the user inputs it from scientific mode
        expression = expression.replace('^', '**')
        
        result = eval(expression, {"__builtins__": None}, allowed_names)
        
        # Format the result nicely
        if isinstance(result, (int, float)):
             result = round(result, 10)
             if result == int(result):
                 result = int(result)

        return jsonify({"result": result})
    except Exception as e:
        return jsonify({"result": "Error"}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8099)