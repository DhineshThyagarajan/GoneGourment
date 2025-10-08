package com.example.gonegourment.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.OffsetDateTime;

@Entity
@Table(name = "unavailable_items", indexes = {
        @Index(name = "idx_unavail_location", columnList = "location_id"),
        @Index(name = "idx_unavail_item_code", columnList = "itemCode")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UnavailableItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    private Location location;

    @Column(nullable = false, length = 80)
    private String itemCode;

    @Column(nullable = false, length = 150)
    private String itemName;

    @Column(nullable = false, length = 200)
    private String reason; // reason for unavailability

    @Column(nullable = false)
    private OffsetDateTime reportedAt;
}

