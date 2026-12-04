package roome.app.Entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;
import org.apache.catalina.User;
import roome.app.Enums.RoomStatus;
import roome.app.Enums.RoomType;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "rooms")
@Getter
@Setter
public class RoomEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Room owner
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    // Basic information
    @NotBlank
    @Column(nullable = false)
    private String title;

    @Column(length = 2000)
    private String description;

    // Location information
    @Column(nullable = false)
    private String college;

    @Column(nullable = false)
    private String city;

    private String area;

    private String address;

    // Financial information
    @NotNull
    @DecimalMin("0.0")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal rentPerPerson;

    @DecimalMin("0.0")
    @Column(precision = 10, scale = 2)
    private BigDecimal deposit;

    // Room capacity
    @Min(1)
    @Column(nullable = false)
    private Integer totalCapacity;

    @Min(0)
    @Column(nullable = false)
    private Integer occupiedCount = 0;

    // Room details
    @Enumerated(EnumType.STRING)
    private RoomType roomType;

    private boolean furnished;

    private boolean wifiAvailable;

    private boolean attachedBathroom;

    private LocalDate availableFrom;

    // Amenities
    @ElementCollection
    @CollectionTable(
            name = "room_amenities",
            joinColumns = @JoinColumn(name = "room_id")
    )
    @Column(name = "amenity")
    private List<String> amenities = new ArrayList<>();

    // Listing status
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RoomStatus status = RoomStatus.ACTIVE;

}

