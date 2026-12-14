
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

        stage('Deploy to AWS EC2') {
            steps {
                sshagent(credentials: ['aws-ec2-ssh']) {
                    sh '''
                        ssh -o StrictHostKeyChecking=no ubuntu@16.178.156.109 '
                            cd ~/cloud-computing &&
                            git pull origin main &&
                            cd website &&
                            sudo docker build -t clouddeploy-public . &&
                            sudo docker rm -f clouddeploy-public || true
                            sudo docker run -d --name clouddeploy-public -p 80:80 --restart unless-stopped clouddeploy-public
                        '
                    '''
                }
            }
        }
    }
}
