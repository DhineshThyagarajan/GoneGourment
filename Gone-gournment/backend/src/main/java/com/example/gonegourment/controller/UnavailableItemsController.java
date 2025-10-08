package com.example.gonegourment.controller;

import com.example.gonegourment.dto.BulkUnavailableItemsRequest;
import com.example.gonegourment.dto.UnavailableItemDto;
import com.example.gonegourment.service.UnavailableItemService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/unavailable")
@RequiredArgsConstructor
public class UnavailableItemsController {

    private final UnavailableItemService unavailableItemService;

    @GetMapping("/{brandCode}/location/{locationCode}")
    public ResponseEntity<List<UnavailableItemDto>> byLocation(@PathVariable String brandCode,
                                                               @PathVariable String locationCode) {
        return ResponseEntity.ok(unavailableItemService.findByBrandAndLocation(brandCode, locationCode));
    }

    @PostMapping("/{brandCode}/bulk")
    public ResponseEntity<List<UnavailableItemDto>> bulk(@PathVariable String brandCode,
                                                          @Valid @RequestBody BulkUnavailableItemsRequest request) {
        return ResponseEntity.ok(unavailableItemService.findByBrandAndLocations(brandCode, request.getLocationCodes()));
    }

    @GetMapping("/{brandCode}/city/{city}")
    public ResponseEntity<List<UnavailableItemDto>> byCity(@PathVariable String brandCode,
                                                            @PathVariable String city) {
        return ResponseEntity.ok(unavailableItemService.findByBrandAndCity(brandCode, city));
    }
}

