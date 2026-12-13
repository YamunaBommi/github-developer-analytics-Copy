package com.example.demo;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class GitHubService {

    @Value("${github.token}")
    private String githubToken;

    private final RestClient restClient;

    public GitHubService() {
        this.restClient = RestClient.builder()
                .baseUrl("https://api.github.com")
                .build();
    }

    public String getUser(String username) {

        return restClient.get()
                .uri("/users/{username}", username)
                .header("Authorization", "Bearer " + githubToken)
                .retrieve()
                .body(String.class);
    }

    public String getRepositories(String username) {

        return restClient.get()
                .uri("/users/{username}/repos", username)
                .header("Authorization", "Bearer " + githubToken)
                .retrieve()
                .body(String.class);
    }
}