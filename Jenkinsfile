pipeline {
  agent any
  stages {
    stage("Checkout") { steps { checkout scm } }
    stage("Install") { steps { sh "npm install" } }
    stage("Smoke check") { steps { sh "node --check src/server.js" } }
  }
}
