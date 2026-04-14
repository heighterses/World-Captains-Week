from flask import Flask, render_template, request, jsonify
from datetime import datetime

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/register')
def register():
    return render_template('register.html')

@app.route('/api/register', methods=['POST'])
def handle_registration():
    data = request.json
    
    # Basic validation
    if not data.get('fullName') or not data.get('email'):
        return jsonify({'error': 'Name and email are required'}), 400
    
    # Here you'd save to database
    registration = {
        'fullName': data.get('fullName'),
        'email': data.get('email'),
        'company': data.get('company'),
        'role': data.get('role'),
        'country': data.get('country'),
        'interests': data.get('interests'),
        'createdAt': datetime.now().isoformat()
    }
    
    return jsonify({'success': True, 'registration': registration}), 201

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
