import type { ICredentialType, Icon, INodeProperties } from 'n8n-workflow'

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
	// Real, honest gap (2026-12-28): no free, zero-cost, Bearer-authed endpoint exists on
	// the live API to verify a key without spending a real credit -- /detect always
	// charges before running, and every other Bearer-authed route also costs. Not wiring
	// a `test` here rather than pointing it at an endpoint that would wrongly report a
	// VALID key as failed (n8n's credential test treats a non-2xx response as failure,
	// and the cheapest real check -- an empty-body /detect call -- returns 400 for a
	// valid key). Needs a real product decision (a dedicated free validation endpoint)
	// before this can be added correctly -- flagged, not guessed around.
}
