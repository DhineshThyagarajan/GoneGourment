package com.example.gonegourment.controller;

import com.example.gonegourment.dto.BrandDto;
import com.example.gonegourment.dto.LocationDto;
import com.example.gonegourment.service.BrandService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/brands")
@RequiredArgsConstructor
public class BrandController {

    private final BrandService brandService;

    @GetMapping
    public ResponseEntity<List<BrandDto>> listBrands() {
        return ResponseEntity.ok(brandService.listBrands());
    }

    @GetMapping("/{brandCode}/cities")
    public ResponseEntity<List<String>> listCities(@PathVariable String brandCode) {
        return ResponseEntity.ok(brandService.listCities(brandCode));
    }

    @GetMapping("/{brandCode}/locations")
    public ResponseEntity<List<LocationDto>> listLocations(@PathVariable String brandCode,
                                                           @RequestParam(required = false) String city) {
        return ResponseEntity.ok(brandService.listLocations(brandCode, city));
    }
}

