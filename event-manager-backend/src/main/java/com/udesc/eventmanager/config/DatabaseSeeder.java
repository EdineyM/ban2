package com.udesc.eventmanager.config;

import com.udesc.eventmanager.model.*;
import com.udesc.eventmanager.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Slf4j
@Configuration
@RequiredArgsConstructor
public class DatabaseSeeder {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final LocationRepository locationRepository;
    private final EventRepository eventRepository;
    private final TicketRepository ticketRepository;
    private final RegistrationRepository registrationRepository;
    private final ScheduleRepository scheduleRepository;
    private final StandRepository standRepository;

    @Bean
    public CommandLineRunner loadData() {
        return args -> {

            if (userRepository.count() > 0) {
                log.info("Banco de dados já possui dados. Pulando seeding.");
                return;
            }

            log.info("Iniciando população do banco de dados...");

            log.info("Criando usuários...");
            
            User admin = new User();
            admin.setEmail("admin@eventmanager.com");
            admin.setPassword("admin123");
            admin.setName("Administrador");
            admin.setPhone("(48) 99999-0000");
            admin.setCpf("000.000.000-00");
            admin.setRole(User.UserRole.ADMIN);
            admin = userRepository.save(admin);

            User organizer1 = new User();
            organizer1.setEmail("maria.silva@events.com");
            organizer1.setPassword("senha123");
            organizer1.setName("Maria Silva");
            organizer1.setPhone("(48) 99999-1111");
            organizer1.setCpf("111.111.111-11");
            organizer1.setRole(User.UserRole.ORGANIZER);
            organizer1.setOrganization("TechEvents Ltda");
            organizer1 = userRepository.save(organizer1);

            User organizer2 = new User();
            organizer2.setEmail("joao.santos@conferences.com");
            organizer2.setPassword("senha123");
            organizer2.setName("João Santos");
            organizer2.setPhone("(48) 99999-2222");
            organizer2.setCpf("222.222.222-22");
            organizer2.setRole(User.UserRole.ORGANIZER);
            organizer2.setOrganization("Conference Pro");
            organizer2 = userRepository.save(organizer2);

            User speaker1 = new User();
            speaker1.setEmail("ana.costa@tech.com");
            speaker1.setPassword("senha123");
            speaker1.setName("Ana Costa");
            speaker1.setPhone("(48) 99999-3333");
            speaker1.setCpf("333.333.333-33");
            speaker1.setRole(User.UserRole.SPEAKER);
            speaker1.setBiography("Especialista em Cloud Computing com 10 anos de experiência");
            speaker1 = userRepository.save(speaker1);

            User speaker2 = new User();
            speaker2.setEmail("carlos.oliveira@dev.com");
            speaker2.setPassword("senha123");
            speaker2.setName("Carlos Oliveira");
            speaker2.setPhone("(48) 99999-4444");
            speaker2.setCpf("444.444.444-44");
            speaker2.setRole(User.UserRole.SPEAKER);
            speaker2.setBiography("Desenvolvedor Full Stack e instrutor de programação");
            speaker2 = userRepository.save(speaker2);

            User participant1 = new User();
            participant1.setEmail("lucia.martins@email.com");
            participant1.setPassword("senha123");
            participant1.setName("Lúcia Martins");
            participant1.setPhone("(48) 99999-5555");
            participant1.setCpf("555.555.555-55");
            participant1.setRole(User.UserRole.PARTICIPANT);
            participant1 = userRepository.save(participant1);

            User participant2 = new User();
            participant2.setEmail("pedro.souza@email.com");
            participant2.setPassword("senha123");
            participant2.setName("Pedro Souza");
            participant2.setPhone("(48) 99999-6666");
            participant2.setCpf("666.666.666-66");
            participant2.setRole(User.UserRole.PARTICIPANT);
            participant2 = userRepository.save(participant2);

            User participant3 = new User();
            participant3.setEmail("juliana.lima@email.com");
            participant3.setPassword("senha123");
            participant3.setName("Juliana Lima");
            participant3.setPhone("(48) 99999-7777");
            participant3.setCpf("777.777.777-77");
            participant3.setRole(User.UserRole.PARTICIPANT);
            participant3 = userRepository.save(participant3);

            log.info("✓ {} usuários criados", userRepository.count());

            log.info("Criando categorias...");
            
            Category techCategory = new Category();
            techCategory.setName("Tecnologia");
            techCategory.setDescription("Eventos relacionados a tecnologia, programação e inovação");
            techCategory.setIcon("💻");
            techCategory = categoryRepository.save(techCategory);

            Category businessCategory = new Category();
            businessCategory.setName("Negócios");
            businessCategory.setDescription("Eventos sobre empreendedorismo, gestão e mercado");
            businessCategory.setIcon("💼");
            businessCategory = categoryRepository.save(businessCategory);

            Category educationCategory = new Category();
            educationCategory.setName("Educação");
            educationCategory.setDescription("Workshops, cursos e eventos educacionais");
            educationCategory.setIcon("📚");
            educationCategory = categoryRepository.save(educationCategory);

            Category healthCategory = new Category();
            healthCategory.setName("Saúde");
            healthCategory.setDescription("Eventos sobre saúde, bem-estar e qualidade de vida");
            healthCategory.setIcon("🏥");
            healthCategory = categoryRepository.save(healthCategory);

            log.info("✓ {} categorias criadas", categoryRepository.count());

            log.info("Criando locais...");
            
            Location location1 = new Location();
            location1.setName("Centro de Convenções de Florianópolis");
            location1.setAddress("Rua dos Eventos, 100");
            location1.setCity("Florianópolis");
            location1.setState("SC");
            location1.setZipCode("88000-000");
            location1.setCapacity(500);
            location1 = locationRepository.save(location1);

            Location location2 = new Location();
            location2.setName("Auditório UDESC");
            location2.setAddress("Av. Madre Benvenuta, 2007");
            location2.setCity("Florianópolis");
            location2.setState("SC");
            location2.setZipCode("88035-001");
            location2.setCapacity(200);
            location2 = locationRepository.save(location2);

            Location location3 = new Location();
            location3.setName("Hotel Majestic");
            location3.setAddress("Av. Beira Mar Norte, 2006");
            location3.setCity("Florianópolis");
            location3.setState("SC");
            location3.setZipCode("88015-710");
            location3.setCapacity(300);
            location3 = locationRepository.save(location3);

            log.info("✓ {} locais criados", locationRepository.count());

            log.info("Criando eventos...");
            
            Event event1 = new Event();
            event1.setName("TechConf 2024");
            event1.setDescription("Conferência de Tecnologia e Inovação com palestras de especialistas da área");
            event1.setStartDate(LocalDateTime.now().plusDays(30));
            event1.setEndDate(LocalDateTime.now().plusDays(32));
            event1.setOrganizer(organizer1);
            event1.setCategory(techCategory);
            event1.setLocation(location1);
            event1.setMaxParticipants(500);
            event1.setStatus(Event.EventStatus.PUBLISHED);
            event1.setImageUrl("https://via.placeholder.com/800x400?text=TechConf+2024");
            event1 = eventRepository.save(event1);

            Event event2 = new Event();
            event2.setName("Workshop de Java Spring Boot");
            event2.setDescription("Workshop prático sobre desenvolvimento de APIs REST com Spring Boot e MongoDB");
            event2.setStartDate(LocalDateTime.now().plusDays(15));
            event2.setEndDate(LocalDateTime.now().plusDays(15).plusHours(8));
            event2.setOrganizer(organizer1);
            event2.setCategory(educationCategory);
            event2.setLocation(location2);
            event2.setMaxParticipants(50);
            event2.setStatus(Event.EventStatus.PUBLISHED);
            event2.setImageUrl("https://via.placeholder.com/800x400?text=Workshop+Java");
            event2 = eventRepository.save(event2);

            Event event3 = new Event();
            event3.setName("Summit de Empreendedorismo");
            event3.setDescription("Encontro de empreendedores com networking e palestras inspiradoras");
            event3.setStartDate(LocalDateTime.now().plusDays(45));
            event3.setEndDate(LocalDateTime.now().plusDays(46));
            event3.setOrganizer(organizer2);
            event3.setCategory(businessCategory);
            event3.setLocation(location3);
            event3.setMaxParticipants(300);
            event3.setStatus(Event.EventStatus.PUBLISHED);
            event3.setImageUrl("https://via.placeholder.com/800x400?text=Summit+Empreendedorismo");
            event3 = eventRepository.save(event3);

            Event event4 = new Event();
            event4.setName("Congresso de Saúde Digital");
            event4.setDescription("Inovações em tecnologia aplicada à saúde");
            event4.setStartDate(LocalDateTime.now().plusDays(60));
            event4.setEndDate(LocalDateTime.now().plusDays(62));
            event4.setOrganizer(organizer2);
            event4.setCategory(healthCategory);
            event4.setLocation(location1);
            event4.setMaxParticipants(400);
            event4.setStatus(Event.EventStatus.PUBLISHED);
            event4.setImageUrl("https://via.placeholder.com/800x400?text=Saude+Digital");
            event4 = eventRepository.save(event4);

            log.info("✓ {} eventos criados", eventRepository.count());

            log.info("Criando ingressos...");
            
            Ticket ticket1 = new Ticket();
            ticket1.setEvent(event1);
            ticket1.setType("VIP");
            ticket1.setPrice(new java.math.BigDecimal("500.00"));
            ticket1.setQuantity(50);
            ticket1.setAvailableQuantity(50);
            ticket1.setDescription("Acesso total + Coffee Break + Certificado Premium");
            ticketRepository.save(ticket1);

            Ticket ticket2 = new Ticket();
            ticket2.setEvent(event1);
            ticket2.setType("REGULAR");
            ticket2.setPrice(new java.math.BigDecimal("250.00"));
            ticket2.setQuantity(450);
            ticket2.setAvailableQuantity(450);
            ticket2.setDescription("Acesso às palestras + Certificado");
            ticketRepository.save(ticket2);

            Ticket ticket3 = new Ticket();
            ticket3.setEvent(event2);
            ticket3.setType("UNICO");
            ticket3.setPrice(new java.math.BigDecimal("150.00"));
            ticket3.setQuantity(50);
            ticket3.setAvailableQuantity(50);
            ticket3.setDescription("Acesso ao workshop + Material didático");
            ticketRepository.save(ticket3);

            Ticket ticket4 = new Ticket();
            ticket4.setEvent(event3);
            ticket4.setType("PREMIUM");
            ticket4.setPrice(new java.math.BigDecimal("800.00"));
            ticket4.setQuantity(100);
            ticket4.setAvailableQuantity(100);
            ticket4.setDescription("Acesso VIP + Networking exclusivo + Jantar");
            ticketRepository.save(ticket4);

            Ticket ticket5 = new Ticket();
            ticket5.setEvent(event3);
            ticket5.setType("STANDARD");
            ticket5.setPrice(new java.math.BigDecimal("400.00"));
            ticket5.setQuantity(200);
            ticket5.setAvailableQuantity(200);
            ticket5.setDescription("Acesso completo ao evento");
            ticketRepository.save(ticket5);

            log.info("✓ {} ingressos criados", ticketRepository.count());

            log.info("Criando inscrições...");
            
            Registration reg1 = new Registration();
            reg1.setEvent(event1);
            reg1.setParticipant(participant1);
            reg1.setTicket(ticket2);
            reg1.setStatus(Registration.RegistrationStatus.CONFIRMED);
            reg1.setQrCode("QR-" + System.currentTimeMillis() + "-1");
            registrationRepository.save(reg1);

            Registration reg2 = new Registration();
            reg2.setEvent(event1);
            reg2.setParticipant(participant2);
            reg2.setTicket(ticket1);
            reg2.setStatus(Registration.RegistrationStatus.CONFIRMED);
            reg2.setQrCode("QR-" + System.currentTimeMillis() + "-2");
            registrationRepository.save(reg2);

            Registration reg3 = new Registration();
            reg3.setEvent(event2);
            reg3.setParticipant(participant3);
            reg3.setTicket(ticket3);
            reg3.setStatus(Registration.RegistrationStatus.CONFIRMED);
            reg3.setQrCode("QR-" + System.currentTimeMillis() + "-3");
            registrationRepository.save(reg3);

            Registration reg4 = new Registration();
            reg4.setEvent(event3);
            reg4.setParticipant(participant1);
            reg4.setTicket(ticket5);
            reg4.setStatus(Registration.RegistrationStatus.CONFIRMED);
            reg4.setQrCode("QR-" + System.currentTimeMillis() + "-4");
            registrationRepository.save(reg4);

            log.info("✓ {} inscrições criadas", registrationRepository.count());

            log.info("Criando programação...");
            
            Schedule schedule1 = new Schedule();
            schedule1.setEvent(event1);
            schedule1.setTitle("Abertura - Tendências em IA");
            schedule1.setDescription("Palestra inaugural sobre inteligência artificial");
            schedule1.setStartTime(event1.getStartDate());
            schedule1.setEndTime(event1.getStartDate().plusHours(2));
            schedule1.setSpeaker(speaker1);
            schedule1.setRoom("Auditório Principal");
            schedule1.setType(Schedule.ScheduleType.KEYNOTE);
            scheduleRepository.save(schedule1);

            Schedule schedule2 = new Schedule();
            schedule2.setEvent(event1);
            schedule2.setTitle("Cloud Computing na Prática");
            schedule2.setDescription("Workshop hands-on com AWS e Azure");
            schedule2.setStartTime(event1.getStartDate().plusHours(3));
            schedule2.setEndTime(event1.getStartDate().plusHours(5));
            schedule2.setSpeaker(speaker1);
            schedule2.setRoom("Sala 1");
            schedule2.setType(Schedule.ScheduleType.WORKSHOP);
            scheduleRepository.save(schedule2);

            Schedule schedule3 = new Schedule();
            schedule3.setEvent(event1);
            schedule3.setTitle("Desenvolvimento Web Moderno");
            schedule3.setDescription("React, Next.js e TypeScript");
            schedule3.setStartTime(event1.getStartDate().plusDays(1));
            schedule3.setEndTime(event1.getStartDate().plusDays(1).plusHours(2));
            schedule3.setSpeaker(speaker2);
            schedule3.setRoom("Auditório Principal");
            schedule3.setType(Schedule.ScheduleType.TALK);
            scheduleRepository.save(schedule3);

            Schedule schedule4 = new Schedule();
            schedule4.setEvent(event2);
            schedule4.setTitle("Spring Boot do Zero ao Deploy");
            schedule4.setDescription("Workshop completo de desenvolvimento backend");
            schedule4.setStartTime(event2.getStartDate());
            schedule4.setEndTime(event2.getStartDate().plusHours(8));
            schedule4.setSpeaker(speaker2);
            schedule4.setRoom("Lab de Informática");
            schedule4.setType(Schedule.ScheduleType.WORKSHOP);
            scheduleRepository.save(schedule4);

            log.info("✓ {} itens de programação criados", scheduleRepository.count());

            log.info("Criando stands...");
            
            Stand stand1 = new Stand();
            stand1.setEvent(event1);
            stand1.setCompanyName("Tech Solutions Ltda");
            stand1.setContactEmail("contato@techsolutions.com");
            stand1.setContactPhone("(48) 3333-1111");
            stand1.setStandNumber("A-01");
            stand1.setCategory("Software");
            stand1.setDescription("Soluções em desenvolvimento de software");
            standRepository.save(stand1);

            Stand stand2 = new Stand();
            stand2.setEvent(event1);
            stand2.setCompanyName("Cloud Experts");
            stand2.setContactEmail("contato@cloudexperts.com");
            stand2.setContactPhone("(48) 3333-2222");
            stand2.setStandNumber("A-02");
            stand2.setCategory("Cloud");
            stand2.setDescription("Consultoria em cloud computing");
            standRepository.save(stand2);

            Stand stand3 = new Stand();
            stand3.setEvent(event3);
            stand3.setCompanyName("Startup Accelerator");
            stand3.setContactEmail("contato@accelerator.com");
            stand3.setContactPhone("(48) 3333-3333");
            stand3.setStandNumber("B-01");
            stand3.setCategory("Negócios");
            stand3.setDescription("Aceleração de startups e investimentos");
            standRepository.save(stand3);

            log.info("✓ {} stands criados", standRepository.count());

            log.info("===========================================");
            log.info("✓ Banco de dados populado com sucesso!");
            log.info("===========================================");
            log.info("Resumo:");
            log.info("  - {} usuários", userRepository.count());
            log.info("  - {} categorias", categoryRepository.count());
            log.info("  - {} locais", locationRepository.count());
            log.info("  - {} eventos", eventRepository.count());
            log.info("  - {} ingressos", ticketRepository.count());
            log.info("  - {} inscrições", registrationRepository.count());
            log.info("  - {} itens de programação", scheduleRepository.count());
            log.info("  - {} stands", standRepository.count());
            log.info("===========================================");
        };
    }
}
