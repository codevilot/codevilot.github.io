#include <stdint.h>

int32_t read_positions(double *out, uint32_t count) {
    if (count != 3) return -1;
#ifdef FAIL_READ
    return -7;
#endif
    out[0] = 0.125;
    out[1] = 0.25;
    out[2] = -0.5;
    return 0;
}
