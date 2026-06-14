package io.ordersphere.order.config;

import org.camunda.bpm.engine.spring.SpringProcessEngineConfiguration;
import org.camunda.bpm.spring.boot.starter.configuration.impl.AbstractCamundaConfiguration;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;

import java.io.IOException;

/**
 * Explicit Camunda configuration to ensure the BPMN file in resources/processes/
 * is always auto-deployed into the embedded Camunda engine.
 */
@Configuration
public class CamundaConfig extends AbstractCamundaConfiguration {

    @Override
    public void preInit(SpringProcessEngineConfiguration configuration) {
        PathMatchingResourcePatternResolver resolver = new PathMatchingResourcePatternResolver();
        try {
            var resources = resolver.getResources("classpath:processes/*.bpmn");
            configuration.setDeploymentResources(resources);
        } catch (IOException e) {
            throw new RuntimeException("Failed to load BPMN process definitions", e);
        }
    }
}
