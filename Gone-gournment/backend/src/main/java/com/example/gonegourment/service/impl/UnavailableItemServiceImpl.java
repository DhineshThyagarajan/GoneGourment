package com.example.gonegourment.service.impl;

import com.example.gonegourment.domain.Location;
import com.example.gonegourment.domain.UnavailableItem;
import com.example.gonegourment.dto.UnavailableItemDto;
import com.example.gonegourment.exception.NotFoundException;
import com.example.gonegourment.repository.LocationRepository;
import com.example.gonegourment.repository.UnavailableItemRepository;
import com.example.gonegourment.service.UnavailableItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UnavailableItemServiceImpl implements UnavailableItemService {

    private final UnavailableItemRepository unavailableItemRepository;
    private final LocationRepository locationRepository;

    @Override
    public List<UnavailableItemDto> findByBrandAndLocation(String brandCode, String locationCode) {
        String brandLower = normalize(brandCode);
        String locLower = normalize(locationCode);
        // ensure location exists
        locationRepository.findByBrandCodeAndLocationCode(brandLower, locLower)
                .orElseThrow(() -> new NotFoundException("Location not found for brand: " + brandCode + " location: " + locationCode));
        return unavailableItemRepository.findByBrandAndLocationCode(brandLower, locLower)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public List<UnavailableItemDto> findByBrandAndLocations(String brandCode, List<String> locationCodes) {
        if (locationCodes == null || locationCodes.isEmpty()) return List.of();
        String brandLower = normalize(brandCode);
        List<String> lowerCodes = locationCodes.stream().filter(Objects::nonNull).map(this::normalize).toList();
        List<UnavailableItem> items = unavailableItemRepository.findByBrandAndLocationCodes(brandLower, lowerCodes);
        return items.stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public List<UnavailableItemDto> findByBrandAndCity(String brandCode, String city) {
        String brandLower = normalize(brandCode);
        String cityLower = city == null ? null : city.toLowerCase();
        List<Location> locations = locationRepository.findByBrandAndOptionalCity(brandLower, cityLower);
        if (locations.isEmpty()) {
            throw new NotFoundException("No locations found for brand: " + brandCode + " city: " + city);
        }
        List<String> codes = locations.stream().map(Location::getLocationCode).toList();
        return findByBrandAndLocations(brandCode, codes);
    }

    private UnavailableItemDto toDto(UnavailableItem ui) {
        Location loc = ui.getLocation();
        return UnavailableItemDto.builder()
                .itemCode(ui.getItemCode())
                .itemName(ui.getItemName())
                .reason(ui.getReason())
                .reportedAt(ui.getReportedAt())
                .locationCode(loc.getLocationCode())
                .locationName(loc.getName())
                .city(loc.getCity())
                .build();
    }

    private String normalize(String v) { return v == null ? null : v.toLowerCase(); }
}
