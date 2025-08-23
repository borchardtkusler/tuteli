# Tuteli

This is the **Tuteli** project.

## Branch Naming Convention

- Features:
Branches should be named according to the user story being implemented, using the format:  
`feat/US_XX`  
where `XX` is the user story number.

- Bug Fixes:
Branches for bug fixes should use the format:  
`bugfix/BUG_XX`  
where `XX` is the bug number.

**Note:** If a corresponding task does not exist for your work, coordinate with the Project Manager (AGES IV) to ensure a task is created before proceeding. This helps maintain alignment and proper tracking of all development activities.

## Commit Guidelines

Commits shall contain a brief description of what was implemented. This helps maintain clarity and traceability throughout the development process.

## How to run locally

1. Create a Python virtual environment (version 3.11):

  ```bash
  python3.11 -m venv tuteli
  source tuteli/bin/activate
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