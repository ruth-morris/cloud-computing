
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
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
                withCredentials([file(credentialsId: 'aws-ec2-keyfile', variable: 'AWS_KEY')]) {
                    sh '''
                        chmod 600 "$AWS_KEY"

                        ssh -i "$AWS_KEY" \
                            -o StrictHostKeyChecking=no \
                            -o BatchMode=yes \
                            ubuntu@16.178.156.109 '
                                set -e
                                cd ~/cloud-computing
                                git fetch origin
                                git reset --hard origin/main
                                cd website
                                sudo docker build --build-arg DEPLOY_TARGET=aws -t clouddeploy-public .
                                sudo docker rm -f clouddeploy-public || true
                                sudo docker run -d --name clouddeploy-public -p 80:80 --restart unless-stopped clouddeploy-public
                            '
                    '''
                }
            }
        }
    }
}
