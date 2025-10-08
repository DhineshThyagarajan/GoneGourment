package com.example.gonegourment.config;

import com.example.gonegourment.domain.Location;
import com.example.gonegourment.domain.RestaurantBrand;
import com.example.gonegourment.domain.UnavailableItem;
import com.example.gonegourment.repository.LocationRepository;
import com.example.gonegourment.repository.RestaurantBrandRepository;
import com.example.gonegourment.repository.UnavailableItemRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Random;

@Component
@RequiredArgsConstructor
@Profile("code-seed") // activate explicitly if you want the old JPA-based seeding
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final RestaurantBrandRepository brandRepository;
    private final LocationRepository locationRepository;
    private final UnavailableItemRepository unavailableItemRepository;

    @Override
    public void run(String... args) {
        if (brandRepository.count() > 0) {
            log.info("[CodeSeeder] Skipping data initialization - already present");
            return;
        }
        log.info("[CodeSeeder] Seeding demo data via JPA (profile=code-seed)...");
        RestaurantBrand taco = brandRepository.save(RestaurantBrand.builder().code("TACOHUT").name("Taco Hut").build());
        RestaurantBrand pizza = brandRepository.save(RestaurantBrand.builder().code("PIZZAPAL").name("Pizza Pal").build());

        Location thNy = locationRepository.save(Location.builder().brand(taco).city("New York").name("Taco Hut Manhattan").locationCode("TH-NY-MAN").build());
        Location thLa = locationRepository.save(Location.builder().brand(taco).city("Los Angeles").name("Taco Hut Downtown LA").locationCode("TH-LA-DT").build());
        Location thChi = locationRepository.save(Location.builder().brand(taco).city("Chicago").name("Taco Hut River North").locationCode("TH-CHI-RN").build());

        Location ppNy = locationRepository.save(Location.builder().brand(pizza).city("New York").name("Pizza Pal Brooklyn").locationCode("PP-NY-BK").build());
        Location ppBos = locationRepository.save(Location.builder().brand(pizza).city("Boston").name("Pizza Pal Cambridge").locationCode("PP-BOS-CAM").build());

        seedItems(thNy, List.of(
                item("S001","Spicy Salsa","Out of stock - tomatoes shortage"),
                item("S002","Corn Tortilla","Supplier delay")));
        seedItems(thLa, List.of(
                item("S010","Guacamole","Avocado quality issue")));
        seedItems(thChi, List.of(
                item("S020","Churros","Fryer maintenance")));

        seedItems(ppNy, List.of(
                item("P001","Mozzarella Cheese","Late delivery"),
                item("P002","Pepperoni","Quality hold")));
        seedItems(ppBos, List.of(
                item("P010","Gluten-Free Crust","High demand shortage")));

        log.info("[CodeSeeder] Seeded {} brands, {} locations, {} unavailable items", brandRepository.count(), locationRepository.count(), unavailableItemRepository.count());
    }

    private UnavailableItem item(String code, String name, String reason) {
        return UnavailableItem.builder()
                .itemCode(code)
                .itemName(name)
                .reason(reason)
                .reportedAt(OffsetDateTime.now().minusHours(new Random().nextInt(48)))
                .build();
    }

    private void seedItems(Location location, List<UnavailableItem> items) {
        for (UnavailableItem i : items) {
            i.setLocation(location);
            unavailableItemRepository.save(i);
        }
    }
}
