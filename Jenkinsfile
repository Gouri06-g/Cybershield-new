
pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Build Project') {
            steps {
                bat 'npm run build'
            }
        }
    }

    post {
        success {
            echo 'CyberShield build completed successfully!'
        }
        failure {
            echo 'CyberShield build failed!'
        }
    }
}
