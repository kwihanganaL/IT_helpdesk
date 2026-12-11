
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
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
    }

    post {
        success {
            echo 'IT Helpdesk pipeline completed successfully!'
        }

        failure {
            echo 'IT Helpdesk pipeline failed. Check the logs.'
        }
    }
}
