pipeline {
  agent any

  options {
    timeout(time: 30, unit: 'MINUTES')
    disableConcurrentBuilds()
  }

  environment {
    CI = 'true'
    COMPOSE_PROJECT_NAME = 'shop'
  }

  stages {
    stage('Start the shop') {
      steps {
        dir('shop') {
          git url: 'https://github.com/Animesh66/demo-front-end.git', branch: 'master'
        }
        sh 'docker compose up -d --build --wait'
      }
    }

    stage('Tests') {
      agent {
        docker {
          image 'mcr.microsoft.com/playwright:v1.66.1-noble'
          args '--network container:shop-api-1 --ipc host'
          reuseNode true
        }
      }
      environment {
        TEST_USER = credentials('test-user')
        TEST_USER_EMAIL = "${TEST_USER_USR}"
        TEST_USER_PASSWORD = "${TEST_USER_PSW}"
        PLAYWRIGHT_JUNIT_OUTPUT_NAME = 'results.xml'
      }
      steps {
        sh 'npm ci'
        sh 'npm run check'
        sh 'npm test -- --reporter=list,html,junit'
      }
    }
  }

  post {
    always {
      sh 'docker compose down -v'
      junit allowEmptyResults: true, testResults: 'results.xml'
      archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
    }
  }
}
