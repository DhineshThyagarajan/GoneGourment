package com.example.gonegourment.controller;

import com.example.gonegourment.dto.BulkUnavailableItemsRequest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.*;

import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class UnavailableItemsControllerTest {

    @LocalServerPort
    private int port;

    @Autowired
    private TestRestTemplate restTemplate;

    private String url(String path) { return "http://localhost:" + port + path; }

    @Test
    void byCity_returnsItems() {
        ResponseEntity<List> resp = restTemplate.getForEntity(url("/api/unavailable/TACOHUT/city/New%20York"), List.class);
        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(resp.getBody()).isNotNull();
        assertThat(resp.getBody().size()).isGreaterThan(0);
        Map first = (Map) resp.getBody().get(0);
        assertThat(first).containsKeys("itemCode","itemName","reason","locationCode","city");
    }

    @Test
    void byLocation_notFound_returns404() {
        ResponseEntity<Map> resp = restTemplate.getForEntity(url("/api/unavailable/TACOHUT/location/UNKNOWN"), Map.class);
        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
    }

    @Test
    void bulk_withEmptyLocations_validationError() {
        BulkUnavailableItemsRequest req = BulkUnavailableItemsRequest.builder()
                .locationCodes(List.of()) // truly empty list triggers @NotEmpty
                .build();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<BulkUnavailableItemsRequest> entity = new HttpEntity<>(req, headers);
        ResponseEntity<Map> resp = restTemplate.postForEntity(url("/api/unavailable/TACOHUT/bulk"), entity, Map.class);
        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
    }

    @Test
    void bulk_withValidLocations_returnsAggregatedItems() {
        BulkUnavailableItemsRequest req = BulkUnavailableItemsRequest.builder()
                .locationCodes(List.of("TH-NY-MAN", "TH-LA-DT"))
                .build();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<BulkUnavailableItemsRequest> entity = new HttpEntity<>(req, headers);
        ResponseEntity<List> resp = restTemplate.postForEntity(url("/api/unavailable/TACOHUT/bulk"), entity, List.class);
        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(resp.getBody()).isNotNull();
        assertThat(resp.getBody().size()).isGreaterThan(0);
    }
}
