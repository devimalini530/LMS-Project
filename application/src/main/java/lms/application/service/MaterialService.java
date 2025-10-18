package lms.application.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import lms.application.entity.Material;
import lms.application.repository.Materialrepository;

@Service
public class MaterialService {

    @Autowired
    private Materialrepository materialRepository;

    public List<Material> getAllMaterials() {
        return materialRepository.findAll();
    }

    public Material save(Material material) {
        return materialRepository.save(material);
    }

    // ✅ Add this method to fix the undefined error
    public List<Material> getMaterialByTrainerId(int trainerId) {
        return materialRepository.findAll()
                                 .stream()
                                 .filter(m -> m.getTrainer().getTrId() == trainerId)
                                 .collect(Collectors.toList());
    }

    public Material getMaterialById(int id) {
        return materialRepository.findById(id).orElse(null);
    }

}
