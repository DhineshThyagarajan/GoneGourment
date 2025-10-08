package com.example.gonegourment.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BulkUnavailableItemsRequest {
    @NotEmpty
    @Size(max = 500, message = "Cannot request more than 500 locations at once")
    private List<String> locationCodes;
}

