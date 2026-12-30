FROM jenkins/jenkins:lts-jdk21
USER root
COPY --from=docker:cli /usr/local/bin/docker /usr/local/bin/docker
COPY --from=docker:cli /usr/local/libexec/docker/cli-plugins /usr/local/libexec/docker/cli-plugins
RUN jenkins-plugin-cli --plugins workflow-aggregator git docker-workflow credentials-binding junit pipeline-graph-view
