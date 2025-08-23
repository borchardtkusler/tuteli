# Tuteli

This is the **Tuteli** project.

## How to run locally

1. Create a Python virtual environment (version 3.11):

  ```bash
  python3.11 -m venv venv
  source venv/bin/activate
  ```

2. Install the dependencies:

  ```bash
  pip install -r requirements.txt
  ```

3. Make sure you are in the server directory:
```bash
cd tuteli/server
```

4. Export the environment variables and start the Flask server:

  ```bash
  export FLASK_APP=src.app
  export FLASK_ENV=development
  flask run
  ```

## Structure

```
tuteli/server/
├── src/                  # Application source code
│   ├── app.py            # Main entry point (Flask)
│   ├── models/           # Data models
│   ├── routes/           # API routes/endpoints
│   └── services/         # Business logic and helper services
├── tests/                # Automated tests
├── requirements.txt      # Python dependencies
├── serverless.yml        # Serverless Framework configuration
├── terraform/            # Terraform scripts and modules
└── README.md             # Project documentation
```