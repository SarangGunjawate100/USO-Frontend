type PageMetaProps = {
  title: string;
  description: string;
};

const PageMeta = ({ title, description }: PageMetaProps) => (
  <>
    <title>{title}</title>
    <meta name="description" content={description} />
  </>
);

export default PageMeta;
