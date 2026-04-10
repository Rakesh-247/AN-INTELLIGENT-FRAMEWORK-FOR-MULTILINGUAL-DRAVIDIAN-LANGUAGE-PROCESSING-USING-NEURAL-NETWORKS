from flask import Flask, request, jsonify
from flask_cors import CORS
from dravidian_nlp import process_text

app = Flask(__name__)
CORS(app)

@app.route('/process', methods=['POST'])
def process():
    data = request.json
    user_text = data.get('text', '')
    task = data.get('task', 'translation')
    target_lang = data.get('targetLanguage', 'tamil')
    result = process_text(user_text, task, target_lang)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)