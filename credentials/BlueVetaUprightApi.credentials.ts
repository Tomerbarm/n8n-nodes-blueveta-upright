import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow'

// BYOK: the n8n user's OWN BlueVetaUpright API key (bvu_live_... / bvu_test_...),
// same auth header the direct REST API and the MCP server both already use.
export class BlueVetaUprightApi implements ICredentialType {
	name = 'blueVetaUprightApi'
	displayName = 'BlueVetaUpright API'
	documentationUrl = 'https://blueveta.com/upright'
	icon: Icon = 'file:../nodes/BlueVetaUpright/upright.svg'
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Your BlueVetaUpright API key from blueveta.com/upright (starts with bvu_live_ or bvu_test_)',
		},
	]
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	}

	// 2026-12-28, Max's relayed yes: a dedicated free /api/upright/check-key endpoint
	// (functions/api/upright/check-key.js) -- authenticated, 200 only for a genuinely
	// valid key, never charges, same rate limiter /detect.js uses. Real, deliberate
	// choice NOT to point this at /detect itself: an empty-body /detect call returns
	// 400 even for a fully valid key (n8n's credential test treats any non-2xx as
	// failure), which would make a correct key look broken.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://blueveta.com',
			url: '/api/upright/check-key',
		},
	}
}
