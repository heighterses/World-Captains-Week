from flask import Flask, render_template, request, jsonify
from datetime import datetime

app = Flask(__name__)

@app.route('/')
def create_event():
    return render_template('create_event.html')

@app.route('/api/create-event', methods=['POST'])
def handle_event_creation():
    data = request.json
    
    # Basic validation
    if not data.get('eventName'):
        return jsonify({'error': 'Event name is required'}), 400
    
    # Here you'd save to database
    event = {
        'eventName': data.get('eventName'),
        'startDate': data.get('startDate'),
        'startTime': data.get('startTime'),
        'endDate': data.get('endDate'),
        'endTime': data.get('endTime'),
        'timezone': data.get('timezone'),
        'location': data.get('location'),
        'description': data.get('description'),
        'ticketPrice': data.get('ticketPrice'),
        'requireApproval': data.get('requireApproval'),
        'capacity': data.get('capacity'),
        'createdAt': datetime.now().isoformat()
    }
    
    return jsonify({'success': True, 'event': event}), 201

if __name__ == '__main__':
    app.run(debug=True)
