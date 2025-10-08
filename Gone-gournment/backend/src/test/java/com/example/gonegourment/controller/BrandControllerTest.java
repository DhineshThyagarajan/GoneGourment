package com.example.gonegourment.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class BrandControllerTest {

    @LocalServerPort
    private int port;

    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    void listBrands_returnsSeededBrands() {
        ResponseEntity<List> resp = restTemplate.getForEntity(url("/api/brands"), List.class);
        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(resp.getBody()).isNotNull();
        assertThat(resp.getBody().size()).isGreaterThanOrEqualTo(2);
        // Each element should contain code & name
        Map first = (Map) resp.getBody().get(0);
        assertThat(first).containsKeys("code", "name");
    }

    @Test
    void listCities_returnsCitiesForBrand() {
        ResponseEntity<List> resp = restTemplate.getForEntity(url("/api/brands/TACOHUT/cities"), List.class);
        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(resp.getBody()).isNotNull();
        assertThat(resp.getBody()).contains("New York");
    }

    private String url(String path) { return "http://localhost:" + port + path; }
}

