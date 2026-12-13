pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'GitHub project downloaded successfully!'
            }
        }

        stage('Check Node and NPM') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }
stage('Check Docker') {
    steps {
        sh 'docker --version'
        sh 'docker ps'
    }
}

        stage('Install Dependencies') {
            steps {
                dir('website') {
                    sh 'npm ci'
                }
            }
        }

        stage('Build React Application') {
            steps {
                dir('website') {
                    sh 'npm run build'
                }
            }
        }

        stage('Deployment Ready') {
            steps {
                echo 'React production build completed!'
            }
        }
    }
}