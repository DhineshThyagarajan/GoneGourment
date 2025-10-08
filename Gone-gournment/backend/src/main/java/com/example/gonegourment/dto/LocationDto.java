package com.example.gonegourment.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LocationDto {
    private String locationCode;
    private String name;
    private String city;
}

