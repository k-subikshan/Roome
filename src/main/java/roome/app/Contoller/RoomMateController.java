package roome.app.Contoller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
@Controller
@RequestMapping("/roommate")
public class RoomMateController {

    @GetMapping("/{slug}")
    public String getRoomDetails(
            @PathVariable String slug) {
        return slug;
    }
}