from flask import Flask, request, send_file, jsonify
import os
from flask_cors import CORS
import subprocess
import requests
from PIL import Image
from io import BytesIO
import traceback

app = Flask(__name__)
CORS(app)

def run_face_swap(target_path, source_path, output_path):
    command = f'python face_swap_simple.py "{source_path}" "{target_path}" "{output_path}"'
    print(f"Running command: {command}")
    result = subprocess.run(command, shell=True, capture_output=True, text=True, cwd=os.path.dirname(__file__))
    print(f"STDOUT: {result.stdout}")
    print(f"STDERR: {result.stderr}")
    print(f"Return code: {result.returncode}")
    if result.returncode != 0:
        raise Exception(f"Face swap failed: {result.stderr}")

@app.route('/face_swap', methods=['POST'])
def upload():
    try:
        print("Received face_swap request")
        print(f"Form data: {request.form}")
        print(f"Files: {request.files}")
        
        if 'target' not in request.form or 'source' not in request.files:
            return jsonify({'error': 'Target URL or source image not found'}), 400
        
        target_url = request.form['target']
        source = request.files['source']

        print(f"Target URL: {target_url}")
        print(f"Source file: {source.filename}")

        # Download the target image
        print("Downloading target image...")
        response = requests.get(target_url)
        response.raise_for_status()
        target_image = Image.open(BytesIO(response.content))

        # Save the target image
        target_path = 'target.jpg'
        target_image.save(target_path)
        print(f"Target image saved to {target_path}")

        # Save the source image
        source_path = 'source.jpg'
        source.save(source_path)
        print(f"Source image saved to {source_path}")

        output_path = 'output.jpg'

        print("Starting face swap...")
        run_face_swap(target_path, source_path, output_path)
        
        print("Face swap completed successfully")
        return send_file(output_path, mimetype='image/jpeg')
        
    except requests.RequestException as e:
        error_msg = f'Failed to download target image: {str(e)}'
        print(f"ERROR: {error_msg}")
        traceback.print_exc()
        return jsonify({'error': error_msg}), 500
    except Exception as e:
        error_msg = f'Unexpected error: {str(e)}'
        print(f"ERROR: {error_msg}")
        traceback.print_exc()
        return jsonify({'error': error_msg}), 500

if __name__ == '__main__':
    app.run(debug=True)
