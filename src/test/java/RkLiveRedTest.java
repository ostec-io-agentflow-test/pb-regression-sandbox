import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

/** APB-4499 live check (16 Dec): one deliberately red class so the runner-kit agent signs a v4 failure. */
class RkLiveRedTest {
    @Test
    void deliberatelyRed() {
        assertEquals(1, 2, "APB-4499 deliberate red");
    }
}
