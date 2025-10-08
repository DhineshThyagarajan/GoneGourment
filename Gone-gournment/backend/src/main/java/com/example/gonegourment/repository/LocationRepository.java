package com.example.gonegourment.repository;

import com.example.gonegourment.domain.Location;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface LocationRepository extends JpaRepository<Location, Long> {
    @Query("select distinct l.city from Location l where lower(l.brand.code)=:brandCodeLower order by l.city asc")
    List<String> findDistinctCitiesByBrand(@Param("brandCodeLower") String brandCodeLower);

    @Query("select l from Location l where lower(l.brand.code)=:brandCodeLower and (:cityLower is null or lower(l.city)=:cityLower) order by l.name asc")
    List<Location> findByBrandAndOptionalCity(@Param("brandCodeLower") String brandCodeLower, @Param("cityLower") String cityLower);

    @Query("select l from Location l join fetch l.brand b where lower(b.code)=:brandCodeLower and lower(l.locationCode)=:locationCodeLower")
    Optional<Location> findByBrandCodeAndLocationCode(@Param("brandCodeLower") String brandCodeLower, @Param("locationCodeLower") String locationCodeLower);

    @Query("select l from Location l join fetch l.brand b where lower(b.code)=:brandCodeLower and lower(l.locationCode) in :codesLower")
    List<Location> findByBrandAndLocationCodes(@Param("brandCodeLower") String brandCodeLower, @Param("codesLower") List<String> codesLower);
}
