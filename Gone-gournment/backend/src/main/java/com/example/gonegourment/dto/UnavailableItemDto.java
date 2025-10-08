package com.example.gonegourment.dto;

import lombok.*;

import java.time.OffsetDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UnavailableItemDto {
    private String itemCode;
    private String itemName;
    private String reason;
    private OffsetDateTime reportedAt;
    private String locationCode; // to help in bulk rendering
    private String locationName;
    private String city;
}

