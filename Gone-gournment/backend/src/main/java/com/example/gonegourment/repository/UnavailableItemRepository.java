package com.example.gonegourment.repository;

import com.example.gonegourment.domain.UnavailableItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface UnavailableItemRepository extends JpaRepository<UnavailableItem, Long> {
    @Query("select ui from UnavailableItem ui join fetch ui.location l join fetch l.brand b where lower(b.code)=:brandCodeLower and lower(l.locationCode)=:locationCodeLower")
    List<UnavailableItem> findByBrandAndLocationCode(@Param("brandCodeLower") String brandCodeLower, @Param("locationCodeLower") String locationCodeLower);

    @Query("select ui from UnavailableItem ui join fetch ui.location l join fetch l.brand b where lower(b.code)=:brandCodeLower and lower(l.locationCode) in :codesLower")
    List<UnavailableItem> findByBrandAndLocationCodes(@Param("brandCodeLower") String brandCodeLower, @Param("codesLower") List<String> codesLower);
}
