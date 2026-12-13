
pipeline {
    agent any

    triggers {
        pollSCM('H/2 * * * *')
    }

    environment {
        DOCKER_IMAGE = 'it-helpdesk:latest'
        DOCKER_CONTAINER = 'it-helpdesk-container'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Downloading IT Helpdesk source code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies...'
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running IT Helpdesk tests...'
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building IT Helpdesk Docker image...'
                sh 'docker build -t it-helpdesk:latest .'
            }
        }
    }

    post {
        success {
            echo 'IT Helpdesk pipeline completed successfully!'
            echo 'Docker image built successfully!'
        }

        failure {
            echo 'IT Helpdesk pipeline failed. Check the logs.'
        }
    }
}
