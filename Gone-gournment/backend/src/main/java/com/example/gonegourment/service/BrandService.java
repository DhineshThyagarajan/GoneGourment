package com.example.gonegourment.service;

import com.example.gonegourment.dto.BrandDto;
import com.example.gonegourment.dto.LocationDto;

import java.util.List;

public interface BrandService {
    List<BrandDto> listBrands();
    List<String> listCities(String brandCode);
    List<LocationDto> listLocations(String brandCode, String city);
}

