import type { Schema, Struct } from '@strapi/strapi';

export interface AuthorComponentAuthorComponent extends Struct.ComponentSchema {
  collectionName: 'components_author_component_author_components';
  info: {
    displayName: 'authorComponent';
    icon: 'apps';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
  };
}

export interface AutomateComponentAutomateComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_automate_component_automate_components';
  info: {
    displayName: 'automateComponent';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    index: Schema.Attribute.String;
    video: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface AutomateWorkflowSectionAutomateWorkflowSection
  extends Struct.ComponentSchema {
  collectionName: 'components_automate_workflow_section_automate_workflow_sections';
  info: {
    displayName: 'automateWorkflowSection';
  };
  attributes: {
    automateWorkflow: Schema.Attribute.Component<
      'automate-component.automate-component',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 3;
        },
        number
      >;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
  };
}

export interface BlogComponentBlogComponent extends Struct.ComponentSchema {
  collectionName: 'components_blog_component_blog_components';
  info: {
    displayName: 'blogComponent';
  };
  attributes: {};
}

export interface BulletPointsComponentsBulletPointsComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_bullet_points_components_bullet_points_components';
  info: {
    displayName: 'bulletPointsComponents';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
  };
}

export interface CardSectionCardSection extends Struct.ComponentSchema {
  collectionName: 'components_card_section_card_sections';
  info: {
    displayName: 'cardSection';
  };
  attributes: {
    cards: Schema.Attribute.Component<
      'cards-components.cards-components',
      true
    >;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
  };
}

export interface CardsComponentsCardsComponents extends Struct.ComponentSchema {
  collectionName: 'components_cards_components_cards_components';
  info: {
    displayName: 'cardsComponents';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    tag: Schema.Attribute.String;
  };
}

export interface CaseStudyCaseStudy extends Struct.ComponentSchema {
  collectionName: 'components_case_study_case_studies';
  info: {
    displayName: 'case study';
  };
  attributes: {
    cases: Schema.Attribute.Relation<'oneToMany', 'api::case.case'>;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
  };
}

export interface CasesCases extends Struct.ComponentSchema {
  collectionName: 'components_cases_cases';
  info: {
    displayName: 'cases';
  };
  attributes: {
    background_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    cases: Schema.Attribute.Relation<'oneToMany', 'api::case.case'>;
    colorCode: Schema.Attribute.String;
    description: Schema.Attribute.String;
    detail_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    detail_title_line_1: Schema.Attribute.String;
    impactComponents: Schema.Attribute.Component<
      'impact-components.impact-components',
      false
    >;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    slug: Schema.Attribute.String;
    steps: Schema.Attribute.Component<
      'steps-components.steps-components',
      true
    >;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface EmpowerSectionEmpowerSection extends Struct.ComponentSchema {
  collectionName: 'components_empower_section_empower_sections';
  info: {
    displayName: 'empowerSection';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface ErpPlateformSectionErpPlateformSection
  extends Struct.ComponentSchema {
  collectionName: 'components_erp_plateform_section_erp_plateform_sections';
  info: {
    displayName: 'ERPPlateformSection';
  };
  attributes: {};
}

export interface ExperienceCompoenetExperienceCompoenet
  extends Struct.ComponentSchema {
  collectionName: 'components_experience_compoenet_experience_compoenets';
  info: {
    displayName: 'experienceCompoenet';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    Stats: Schema.Attribute.Component<'stats.stats', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 4;
        },
        number
      >;
  };
}

export interface FeatureSectionsFeatureSections extends Struct.ComponentSchema {
  collectionName: 'components_feature_sections_feature_sections';
  info: {
    displayName: 'featureComponents';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    features: Schema.Attribute.Component<'features-components.features', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
          min: 6;
        },
        number
      >;
    heading: Schema.Attribute.String;
  };
}

export interface FeaturesArrayFeaturesArray extends Struct.ComponentSchema {
  collectionName: 'components_features_array_features_arrays';
  info: {
    displayName: 'featuresArray';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface FeaturesComponentFeaturesComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_features_component_features_components';
  info: {
    displayName: 'featuresComponent';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface FeaturesComponentsFeatures extends Struct.ComponentSchema {
  collectionName: 'components_features_components_features';
  info: {
    displayName: 'features';
  };
  attributes: {
    colorCode: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    label: Schema.Attribute.String;
  };
}

export interface FeaturesWithDescriprionComponentsFeaturesWithDescriprionComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_features_with_descriprion_components_features_with_descriprion_components';
  info: {
    displayName: 'featuresWithDescriprionComponents';
  };
  attributes: {
    colorCode: Schema.Attribute.String;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface FooterFooter extends Struct.ComponentSchema {
  collectionName: 'components_footer_footers';
  info: {
    displayName: 'footer';
  };
  attributes: {};
}

export interface FooterService extends Struct.ComponentSchema {
  collectionName: 'components_footer_services';
  info: {
    displayName: 'service';
  };
  attributes: {
    text: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface FooterSubHeadingComponent extends Struct.ComponentSchema {
  collectionName: 'components_footer_sub_heading_components';
  info: {
    displayName: 'SubHeadingComponent';
  };
  attributes: {
    Footer: Schema.Attribute.Component<'link.footer-links', false>;
    subHeading: Schema.Attribute.Component<
      'sub-heading-component.sub-heading',
      false
    >;
  };
}

export interface FunctionComponentsFunctionComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_function_components_function_components';
  info: {
    displayName: 'functionComponents';
  };
  attributes: {
    bulletPoints: Schema.Attribute.Component<
      'solutionbullet-points-component.solutionbullet-points-component',
      true
    >;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface FunctionSectionFunctionSection extends Struct.ComponentSchema {
  collectionName: 'components_function_section_function_sections';
  info: {
    displayName: 'functionSection';
  };
  attributes: {
    functions: Schema.Attribute.Component<
      'function-components.function-components',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 4;
        },
        number
      >;
    heading: Schema.Attribute.String;
  };
}

export interface HeaderButtonHeaderButton extends Struct.ComponentSchema {
  collectionName: 'components_header_button_header_buttons';
  info: {
    displayName: 'headerButton';
  };
  attributes: {
    Link: Schema.Attribute.String;
    Text: Schema.Attribute.String;
  };
}

export interface HeroSectionHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_hero_section_hero_sections';
  info: {
    displayName: 'HeroSection';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.RichText;
    heading_line1: Schema.Attribute.String;
    heading_line2: Schema.Attribute.String;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface HighlightsComponentsHighlightsComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_highlights_components_highlights_components';
  info: {
    displayName: 'highlightsComponents';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface IconComponentsIcon extends Struct.ComponentSchema {
  collectionName: 'components_icon_components_icons';
  info: {
    displayName: 'icon';
  };
  attributes: {
    alternativeText: Schema.Attribute.String;
    href: Schema.Attribute.String;
    name: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface ImageComponentsImageComponents extends Struct.ComponentSchema {
  collectionName: 'components_image_components_image_components';
  info: {
    displayName: 'imageComponents';
  };
  attributes: {
    alternativeText: Schema.Attribute.String;
    height: Schema.Attribute.Decimal;
    logo: Schema.Attribute.Component<'logo.logo', false>;
    mime: Schema.Attribute.String;
    name: Schema.Attribute.String;
    size: Schema.Attribute.Decimal;
    url: Schema.Attribute.String;
    width: Schema.Attribute.Decimal;
  };
}

export interface ImpactComponentsImpactComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_impact_components_impact_components';
  info: {
    displayName: 'impactComponents';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    title_line_1: Schema.Attribute.String;
    title_line_2: Schema.Attribute.String;
  };
}

export interface IntegrateSectionIntegrateSection
  extends Struct.ComponentSchema {
  collectionName: 'components_integrate_section_integrate_sections';
  info: {
    displayName: 'integrateSection';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    features: Schema.Attribute.Component<
      'features-component.features-component',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 4;
        },
        number
      >;
    heading: Schema.Attribute.String;
  };
}

export interface JoinButtonComponentsJoinButtonComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_join_button_components_join_button_components';
  info: {
    displayName: 'joinButtonComponents';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    text: Schema.Attribute.String;
  };
}

export interface JoinSectionJoinSection extends Struct.ComponentSchema {
  collectionName: 'components_join_section_join_sections';
  info: {
    displayName: 'joinSection';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    joinButton: Schema.Attribute.Component<
      'join-button-components.join-button-components',
      false
    >;
    requestButton: Schema.Attribute.Component<
      'request-button-components.request-button-components',
      false
    >;
  };
}

export interface LeaderSectionLeaderSection extends Struct.ComponentSchema {
  collectionName: 'components_leader_section_leader_sections';
  info: {
    displayName: 'leaderSection';
  };
  attributes: {
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface LeftComponentsLeftComponents extends Struct.ComponentSchema {
  collectionName: 'components_left_components_left_components';
  info: {
    displayName: 'leftComponents';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    headquarters: Schema.Attribute.String;
    highlights: Schema.Attribute.Component<
      'highlights-components.highlights-components',
      true
    >;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    industry: Schema.Attribute.String;
  };
}

export interface LinkFooterLinks extends Struct.ComponentSchema {
  collectionName: 'components_link_footer_links';
  info: {
    displayName: 'FooterLinks';
  };
  attributes: {};
}

export interface LinkLinks extends Struct.ComponentSchema {
  collectionName: 'components_link_links';
  info: {
    displayName: 'Links';
  };
  attributes: {
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface LogoLogo extends Struct.ComponentSchema {
  collectionName: 'components_logo_logos';
  info: {
    displayName: 'Logo';
  };
  attributes: {
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    Logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Text: Schema.Attribute.String;
  };
}

export interface MetricsComponentsMetricsComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_metrics_components_metrics_components';
  info: {
    displayName: 'metricsComponents';
    icon: 'arrowLeft';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface NavbarNavbar extends Struct.ComponentSchema {
  collectionName: 'components_navbar_navbars';
  info: {
    displayName: 'Navbar';
  };
  attributes: {
    Links: Schema.Attribute.String;
    NavItem: Schema.Attribute.String;
  };
}

export interface NewsLetteerComponentsNewsLetter
  extends Struct.ComponentSchema {
  collectionName: 'components_news_letteer_components_news_letters';
  info: {
    displayName: 'newsLetter';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    is_hidden: Schema.Attribute.Boolean;
  };
}

export interface PersonComponentsPersonComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_person_components_person_components';
  info: {
    displayName: 'personComponents';
  };
  attributes: {
    designation: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
  };
}

export interface PlateformComponentsPlateformComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_plateform_components_plateform_components';
  info: {
    displayName: 'plateformComponents';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    platforms: Schema.Attribute.Component<
      'platefrom-component.platefrom-component',
      true
    >;
  };
}

export interface PlatefromComponentPlatefromComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_platefrom_component_platefrom_components';
  info: {
    displayName: 'platefromComponent';
  };
  attributes: {
    href: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface PlatformComponentsPlatformComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_platform_components_platform_components';
  info: {
    displayName: 'platformComponents';
  };
  attributes: {
    buttonhref: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
  };
}

export interface PriceComponentsPriceComponents extends Struct.ComponentSchema {
  collectionName: 'components_price_components_price_components';
  info: {
    displayName: 'priceComponents';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    featured_text: Schema.Attribute.String;
    features: Schema.Attribute.Component<'features-array.features-array', true>;
    is_featured: Schema.Attribute.Boolean;
    is_month: Schema.Attribute.Boolean;
    is_price_shown: Schema.Attribute.Boolean;
    price: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface PriceSectionPriceSection extends Struct.ComponentSchema {
  collectionName: 'components_price_section_price_sections';
  info: {
    displayName: 'priceSection';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    packages: Schema.Attribute.Component<
      'price-components.price-components',
      false
    >;
  };
}

export interface RequestButtonComponentsRequestButtonComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_request_button_components_request_button_components';
  info: {
    displayName: 'requestButtonComponents';
  };
  attributes: {
    href: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface ReviewSectionReviewSection extends Struct.ComponentSchema {
  collectionName: 'components_review_section_review_sections';
  info: {
    displayName: 'reviewSection';
  };
  attributes: {
    heading: Schema.Attribute.String;
    reviews: Schema.Attribute.Component<
      'reviews-components.reviews-components',
      true
    >;
  };
}

export interface ReviewReview extends Struct.ComponentSchema {
  collectionName: 'components_review_reviews';
  info: {
    displayName: 'review';
  };
  attributes: {
    heading: Schema.Attribute.String;
    reviews: Schema.Attribute.Relation<'oneToMany', 'api::review.review'>;
  };
}

export interface ReviewsComponentsReviewsComponents
  extends Struct.ComponentSchema {
  collectionName: 'components_reviews_components_reviews_components';
  info: {
    displayName: 'reviewsComponents';
  };
  attributes: {
    left: Schema.Attribute.Component<'left-components.left-components', false>;
    right: Schema.Attribute.Component<
      'right-components.right-components',
      false
    >;
  };
}

export interface RightComponentsRightComponents extends Struct.ComponentSchema {
  collectionName: 'components_right_components_right_components';
  info: {
    displayName: 'rightComponents';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    person: Schema.Attribute.Component<
      'person-components.person-components',
      false
    >;
    review: Schema.Attribute.Text;
  };
}

export interface ServiceService extends Struct.ComponentSchema {
  collectionName: 'components_service_services';
  info: {
    displayName: 'Service';
  };
  attributes: {
    Links: Schema.Attribute.Component<'link.links', true>;
    title: Schema.Attribute.String;
  };
}

export interface SocialsComponentSocialsComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_socials_component_socials_components';
  info: {
    displayName: 'socialsComponent';
  };
  attributes: {
    href: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface SolutionbulletPointsComponentSolutionbulletPointsComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_solutionbullet_points_component_solutionbullet_points_components';
  info: {
    displayName: 'SolutionbulletPointsComponent';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface StandoutSectionStandoutSection extends Struct.ComponentSchema {
  collectionName: 'components_standout_section_standout_sections';
  info: {
    displayName: 'standoutSection';
  };
  attributes: {
    bulletPoints: Schema.Attribute.Component<
      'bullet-points-components.bullet-points-components',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 3;
        },
        number
      >;
    description: Schema.Attribute.RichText;
    features: Schema.Attribute.Component<
      'features-with-descriprion-components.features-with-descriprion-components',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 4;
        },
        number
      >;
    heading: Schema.Attribute.String;
  };
}

export interface StatsStats extends Struct.ComponentSchema {
  collectionName: 'components_stats_stats';
  info: {
    displayName: 'Stats';
  };
  attributes: {
    colorCode: Schema.Attribute.String;
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface StepsComponentsStepsComponents extends Struct.ComponentSchema {
  collectionName: 'components_steps_components_steps_components';
  info: {
    displayName: 'stepsComponents';
  };
  attributes: {
    badge_bg_color: Schema.Attribute.String;
    badge_text: Schema.Attribute.String;
    description: Schema.Attribute.RichText;
    is_first: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface SubHeadingComponentSubHeading extends Struct.ComponentSchema {
  collectionName: 'components_sub_heading_component_sub_headings';
  info: {
    displayName: 'SubHeading';
  };
  attributes: {
    bold_text: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface TeamSectionTeamSection extends Struct.ComponentSchema {
  collectionName: 'components_team_section_team_sections';
  info: {
    displayName: 'TeamSection';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    metrics: Schema.Attribute.Component<
      'metrics-components.metrics-components',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 4;
        },
        number
      >;
    title: Schema.Attribute.String;
  };
}

export interface TemplateComponentTemplateComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_template_component_template_components';
  info: {
    displayName: 'TemplateComponent';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    templates: Schema.Attribute.Component<'template.template', true>;
  };
}

export interface TemplateTemplate extends Struct.ComponentSchema {
  collectionName: 'components_template_templates';
  info: {
    displayName: 'template';
  };
  attributes: {
    buttonhref: Schema.Attribute.String;
    description: Schema.Attribute.RichText;
    is_featured: Schema.Attribute.Boolean;
    label: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'author-component.author-component': AuthorComponentAuthorComponent;
      'automate-component.automate-component': AutomateComponentAutomateComponent;
      'automate-workflow-section.automate-workflow-section': AutomateWorkflowSectionAutomateWorkflowSection;
      'blog-component.blog-component': BlogComponentBlogComponent;
      'bullet-points-components.bullet-points-components': BulletPointsComponentsBulletPointsComponents;
      'card-section.card-section': CardSectionCardSection;
      'cards-components.cards-components': CardsComponentsCardsComponents;
      'case-study.case-study': CaseStudyCaseStudy;
      'cases.cases': CasesCases;
      'empower-section.empower-section': EmpowerSectionEmpowerSection;
      'erp-plateform-section.erp-plateform-section': ErpPlateformSectionErpPlateformSection;
      'experience-compoenet.experience-compoenet': ExperienceCompoenetExperienceCompoenet;
      'feature-sections.feature-sections': FeatureSectionsFeatureSections;
      'features-array.features-array': FeaturesArrayFeaturesArray;
      'features-component.features-component': FeaturesComponentFeaturesComponent;
      'features-components.features': FeaturesComponentsFeatures;
      'features-with-descriprion-components.features-with-descriprion-components': FeaturesWithDescriprionComponentsFeaturesWithDescriprionComponents;
      'footer.footer': FooterFooter;
      'footer.service': FooterService;
      'footer.sub-heading-component': FooterSubHeadingComponent;
      'function-components.function-components': FunctionComponentsFunctionComponents;
      'function-section.function-section': FunctionSectionFunctionSection;
      'header-button.header-button': HeaderButtonHeaderButton;
      'hero-section.hero-section': HeroSectionHeroSection;
      'highlights-components.highlights-components': HighlightsComponentsHighlightsComponents;
      'icon-components.icon': IconComponentsIcon;
      'image-components.image-components': ImageComponentsImageComponents;
      'impact-components.impact-components': ImpactComponentsImpactComponents;
      'integrate-section.integrate-section': IntegrateSectionIntegrateSection;
      'join-button-components.join-button-components': JoinButtonComponentsJoinButtonComponents;
      'join-section.join-section': JoinSectionJoinSection;
      'leader-section.leader-section': LeaderSectionLeaderSection;
      'left-components.left-components': LeftComponentsLeftComponents;
      'link.footer-links': LinkFooterLinks;
      'link.links': LinkLinks;
      'logo.logo': LogoLogo;
      'metrics-components.metrics-components': MetricsComponentsMetricsComponents;
      'navbar.navbar': NavbarNavbar;
      'news-letteer-components.news-letter': NewsLetteerComponentsNewsLetter;
      'person-components.person-components': PersonComponentsPersonComponents;
      'plateform-components.plateform-components': PlateformComponentsPlateformComponents;
      'platefrom-component.platefrom-component': PlatefromComponentPlatefromComponent;
      'platform-components.platform-components': PlatformComponentsPlatformComponents;
      'price-components.price-components': PriceComponentsPriceComponents;
      'price-section.price-section': PriceSectionPriceSection;
      'request-button-components.request-button-components': RequestButtonComponentsRequestButtonComponents;
      'review-section.review-section': ReviewSectionReviewSection;
      'review.review': ReviewReview;
      'reviews-components.reviews-components': ReviewsComponentsReviewsComponents;
      'right-components.right-components': RightComponentsRightComponents;
      'service.service': ServiceService;
      'socials-component.socials-component': SocialsComponentSocialsComponent;
      'solutionbullet-points-component.solutionbullet-points-component': SolutionbulletPointsComponentSolutionbulletPointsComponent;
      'standout-section.standout-section': StandoutSectionStandoutSection;
      'stats.stats': StatsStats;
      'steps-components.steps-components': StepsComponentsStepsComponents;
      'sub-heading-component.sub-heading': SubHeadingComponentSubHeading;
      'team-section.team-section': TeamSectionTeamSection;
      'template-component.template-component': TemplateComponentTemplateComponent;
      'template.template': TemplateTemplate;
    }
  }
}
