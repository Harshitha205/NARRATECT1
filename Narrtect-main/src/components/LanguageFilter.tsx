import React from 'react';
import { useStoryContext } from '../contexts/StoryContext';

const LanguageFilter: React.FC = () => {
	const { stories, filters, updateFilters } = useStoryContext();

	const uniqueLanguages = Array.from(new Set(stories.map((s) => s.originalLanguage)));
	const uniqueRegions = Array.from(new Set(stories.map((s) => s.region)));

	return (
		<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
				<select
					value={filters.language ?? ''}
					onChange={(e) => updateFilters({ language: e.target.value || undefined })}
					className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
				>
					<option value="">All Languages</option>
					{uniqueLanguages.map((lang) => (
						<option key={lang} value={lang}>
							{lang}
						</option>
					))}
				</select>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
				<select
					value={filters.region ?? ''}
					onChange={(e) => updateFilters({ region: e.target.value || undefined })}
					className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
				>
					<option value="">All Regions</option>
					{uniqueRegions.map((reg) => (
						<option key={reg} value={reg}>
							{reg}
						</option>
					))}
				</select>
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">Genre</label>
				<select
					value={filters.genre ?? ''}
					onChange={(e) => updateFilters({ genre: e.target.value || undefined })}
					className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
				>
					<option value="">All Genres</option>
					<option value="folktale">Folktale</option>
					<option value="legend">Legend</option>
					<option value="personal">Personal</option>
					<option value="historical">Historical</option>
					<option value="educational">Educational</option>
					<option value="spiritual">Spiritual</option>
				</select>
			</div>
		</div>
	);
};

export default LanguageFilter;


