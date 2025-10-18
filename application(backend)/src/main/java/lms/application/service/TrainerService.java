package lms.application.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import lms.application.entity.Trainer;
import lms.application.repository.TrainerRepository;

@Service
public class TrainerService {

    @Autowired
    private TrainerRepository trainerRepository;

    public List<Trainer> getAllTrainers() {
        return trainerRepository.findAll();
    }

    public Trainer getTrainerById(int trId) {
        return trainerRepository.findById(trId).orElse(null);
    }

    public Trainer save(Trainer trainer) {
        return trainerRepository.save(trainer);
    }

    public void deleteTrainerById(int trId) {
        trainerRepository.deleteById(trId);
    }
}
