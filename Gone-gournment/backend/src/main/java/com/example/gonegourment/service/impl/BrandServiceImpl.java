package com.example.gonegourment.service.impl;

import com.example.gonegourment.domain.Location;
import com.example.gonegourment.dto.BrandDto;
import com.example.gonegourment.dto.LocationDto;
import com.example.gonegourment.repository.LocationRepository;
import com.example.gonegourment.repository.RestaurantBrandRepository;
import com.example.gonegourment.service.BrandService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BrandServiceImpl implements BrandService {

    private final RestaurantBrandRepository brandRepository;
    private final LocationRepository locationRepository;

    @Override
    public List<BrandDto> listBrands() {
        return brandRepository.findAll().stream()
                .map(b -> BrandDto.builder().code(b.getCode()).name(b.getName()).build())
                .collect(Collectors.toList());
    }

    @Override
    public List<String> listCities(String brandCode) {
        String brandCodeLower = normalize(brandCode);
        return locationRepository.findDistinctCitiesByBrand(brandCodeLower);
    }

    @Override
    public List<LocationDto> listLocations(String brandCode, String city) {
        String brandCodeLower = normalize(brandCode);
        String cityLower = city == null ? null : city.toLowerCase();
        return locationRepository.findByBrandAndOptionalCity(brandCodeLower, cityLower).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    private LocationDto toDto(Location l) {
        return LocationDto.builder()
                .locationCode(l.getLocationCode())
                .name(l.getName())
                .city(l.getCity())
                .build();
    }

    private String normalize(String v) { return v == null ? null : v.toLowerCase(); }
}
