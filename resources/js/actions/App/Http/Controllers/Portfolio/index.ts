import ContactMessageController from './ContactMessageController';
import AnalyticsController from './AnalyticsController';
import PortfolioProfileController from './PortfolioProfileController';
import ProjectController from './ProjectController';
import DeploymentStatusController from './DeploymentStatusController';
import GithubSyncController from './GithubSyncController';
import ReorderController from './ReorderController';
import SkillController from './SkillController';
import EducationController from './EducationController';
import CertificateController from './CertificateController';
import PortfolioSectionController from './PortfolioSectionController';
const Portfolio = {
    ContactMessageController: Object.assign(
        ContactMessageController,
        ContactMessageController,
    ),
    AnalyticsController: Object.assign(
        AnalyticsController,
        AnalyticsController,
    ),
    PortfolioProfileController: Object.assign(
        PortfolioProfileController,
        PortfolioProfileController,
    ),
    ProjectController: Object.assign(ProjectController, ProjectController),
    DeploymentStatusController: Object.assign(
        DeploymentStatusController,
        DeploymentStatusController,
    ),
    GithubSyncController: Object.assign(
        GithubSyncController,
        GithubSyncController,
    ),
    ReorderController: Object.assign(ReorderController, ReorderController),
    SkillController: Object.assign(SkillController, SkillController),
    EducationController: Object.assign(
        EducationController,
        EducationController,
    ),
    CertificateController: Object.assign(
        CertificateController,
        CertificateController,
    ),
    PortfolioSectionController: Object.assign(
        PortfolioSectionController,
        PortfolioSectionController,
    ),
};

export default Portfolio;
