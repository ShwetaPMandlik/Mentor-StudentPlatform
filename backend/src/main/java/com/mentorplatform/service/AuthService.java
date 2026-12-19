
package com.mentorplatform.service;

import com.mentorplatform.dto.AuthResponse;
import com.mentorplatform.dto.LoginRequest;
import com.mentorplatform.dto.RegisterRequest;
import com.mentorplatform.entity.User;
import com.mentorplatform.repository.UserRepository;
import com.mentorplatform.service.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    public String register(RegisterRequest request) {

        String email = request.getEmail()
                .trim().toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "Email is already registered");
        }

        String role = request.getRole().toUpperCase();

        if (!Set.of("MENTOR", "STUDENT").contains(role)) {
            throw new IllegalArgumentException("Invalid role");
        }


        User user = new User();

        user.setName(request.getName().trim());
        user.setEmail(email);

        // Never save a plain-text password
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Public self-registration creates students only
        //user.setRole("STUDENT");
        user.setRole(role);

        userRepository.save(user);

       return "user registered successfully";

    }
    public AuthResponse login(LoginRequest request) {

        String email = request.getEmail()
                .trim().toLowerCase(Locale.ROOT);

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        email,
                        request.getPassword()
                )
        );

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        UserDetails userDetails =
                org.springframework.security.core.userdetails.User
                        .withUsername(user.getEmail())
                        .password(user.getPassword())
                        .authorities("ROLE_" + user.getRole())
                        .build();

        String token = jwtService.generateToken(userDetails);

        return new AuthResponse(
                token,
                user.getId(),
                user.getName(),
                user.getRole()
        );
    }
}
