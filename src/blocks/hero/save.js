import { useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		heading,
		subheading,
		buttonLabel,
		buttonUrl,
		buttonOpenInNewTab,
		backgroundColor,
		textColor,
		backgroundImageUrl,
		backgroundImageAlt,
		layout,
		minHeight,
	} = attributes;

	const blockProps = useBlockProps.save( {
		className: `wp-block-wp-blocks-hero hero-layout-${ layout }`,
		style: {
			backgroundColor: backgroundImageUrl ? undefined : backgroundColor,
			color: textColor,
			minHeight,
			backgroundImage: backgroundImageUrl
				? `url(${ backgroundImageUrl })`
				: undefined,
		},
	} );

	return (
		<div { ...blockProps }>
			{ backgroundImageUrl && (
				<div
					className="hero-overlay"
					aria-hidden="true"
					style={ { backgroundColor: backgroundColor + 'aa' } }
				/>
			) }
			<div className="hero-content">
				{ heading && (
					<h1 className="hero-heading">{ heading }</h1>
				) }
				{ subheading && (
					<p className="hero-subheading">{ subheading }</p>
				) }
				{ buttonLabel && buttonUrl && (
					<a
						href={ buttonUrl }
						className="hero-button"
						{ ...( buttonOpenInNewTab
							? { target: '_blank', rel: 'noreferrer noopener' }
							: {} ) }
					>
						{ buttonLabel }
					</a>
				) }
			</div>
		</div>
	);
}
