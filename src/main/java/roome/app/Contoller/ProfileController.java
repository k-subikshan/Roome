package roome.app.Contoller;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    @GetMapping
    public ResponseEntity<?> getProfile(HttpSession session) {
        session.setAttribute("profile","got");
        return ResponseEntity.ok("Profile details");
    }

    @PutMapping
    public ResponseEntity<?> editProfile(
            @RequestBody String profileRequest) {

        return ResponseEntity.ok("Profile updated");
    }
}