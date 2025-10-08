package com.example.gonegourment.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.info.License;
import org.springframework.context.annotation.Configuration;

@OpenAPIDefinition(
        info = @Info(
                title = "Gone Gourment Unavailable Items API",
                version = "v1",
                description = "Bulk + single queries for unavailable menu items by brand, city, and location.",
                contact = @Contact(name = "Engineering", email = "eng@example.com"),
                license = @License(name = "Apache 2.0")
        )
)
@Configuration
public class OpenApiConfig {
    // Additional OpenAPI customization can be added here if needed later.
}

