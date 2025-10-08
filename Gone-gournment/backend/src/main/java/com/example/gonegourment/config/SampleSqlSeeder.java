package com.example.gonegourment.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.init.ResourceDatabasePopulator;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;

/**
 * SQL seeding component.
 * Modes:
 *  - One-time (default): executes only first run; controlled by app.seed.sample-sql=true & app.seed.always-reseed=false
 *  - Always reseed: truncates & reloads on every startup when app.seed.always-reseed=true
 */
@Component
public class SampleSqlSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(SampleSqlSeeder.class);
    private static final String MARKER_CODE = "SAMPLE_SQL";

    private final boolean enabled;
    private final boolean alwaysReseed;
    private final JdbcTemplate jdbcTemplate;
    private final DataSource dataSource;

    public SampleSqlSeeder(
            @Value("${app.seed.sample-sql:true}") boolean enabled,
            @Value("${app.seed.always-reseed:false}") boolean alwaysReseed,
            JdbcTemplate jdbcTemplate,
            DataSource dataSource) {
        this.enabled = enabled;
        this.alwaysReseed = alwaysReseed;
        this.jdbcTemplate = jdbcTemplate;
        this.dataSource = dataSource;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (!enabled) {
            log.info("[SqlSeeder] Skipping sample SQL seeding (app.seed.sample-sql=false)");
            return;
        }
        try {
            if (alwaysReseed) {
                log.info("[SqlSeeder] always-reseed=true -> reseeding database NOW");
                executeScript();
                upsertMarker();
                return;
            }
            createMarkerTableIfNeeded();
            if (alreadyExecuted()) {
                log.info("[SqlSeeder] Seed script previously executed (marker present). Skipping (always-reseed=false).");
                return;
            }
            log.info("[SqlSeeder] First-time execution -> running sample seed script");
            executeScript();
            upsertMarker();
            log.info("[SqlSeeder] Sample seed data loaded successfully (one-time mode).");
        } catch (Exception ex) {
            log.error("[SqlSeeder] Failed to execute seed script: {}", ex.getMessage(), ex);
        }
    }

    private void executeScript() {
        ResourceDatabasePopulator populator = new ResourceDatabasePopulator(new ClassPathResource("sql/sample_seed.sql"));
        populator.execute(dataSource);
    }

    private void createMarkerTableIfNeeded() {
        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS app_seed_history (" +
                "code VARCHAR(100) PRIMARY KEY, " +
                "executed_at TIMESTAMPTZ NOT NULL DEFAULT now()" +
                ")");
    }

    private boolean alreadyExecuted() {
        Integer exists = jdbcTemplate.query("SELECT 1 FROM app_seed_history WHERE code=?", rs -> rs.next() ? 1 : 0, MARKER_CODE);
        return exists != null && exists == 1;
    }

    private void upsertMarker() {
        createMarkerTableIfNeeded();
        jdbcTemplate.update("INSERT INTO app_seed_history(code) VALUES (?) ON CONFLICT (code) DO UPDATE SET executed_at = now()", MARKER_CODE);
    }
}
